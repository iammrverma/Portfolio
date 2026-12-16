import { getFirestore, collection, getDocs, addDoc, serverTimestamp, setDoc, doc, getDoc, updateDoc, deleteDoc, writeBatch, } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyDT17V8DKY9CKoZCLB27T4xQMAxHyzypwk",
  authDomain: "portfolio-533b7.firebaseapp.com",
  projectId: "portfolio-533b7",
  storageBucket: "portfolio-533b7.firebasestorage.com",
  messagingSenderId: "805706449107",
  appId: "1:805706449107:web:d0e9d182da73bo679d5426",
};

export const generateSlug = (title) =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export const auth = getAuth(app);

//
// 🔹 Utility: Normalize Firestore timestamps → ISO
//
const normalizeTimestamps = (data) => {
  if (Array.isArray(data)) {
    return data.map((item) =>
      item.timestamp?.toDate
        ? { ...item, timestamp: item.timestamp.toDate().toISOString() }
        : item
    );
  }
  if (data?.timestamp?.toDate) {
    return { ...data, timestamp: data.timestamp.toDate().toISOString() };
  }
  return data;
};

const requireAuth = (action) => {
  if (!auth.currentUser) {
    console.error(`User not logged in: cannot ${action}`);
    return false;
  }
  return true;
};

const checkSlugAvailability = async (slug) => {
  const snap = await getDoc(doc(db, "articlesMeta", slug));
  return !snap.exists();
};


//
// 🔹 FETCHERS (READ)
//
const fetchProjects = async () => {
  try {
    const snapshot = await getDocs(collection(db, "projects"));
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
};

const fetchSaas = async () => {
  try {
    const snapshot = await getDocs(collection(db, "saas"));
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching saas:", error);
    return [];
  }
};

const fetchArticle = async (slug) => {
  try {
    const docRef = doc(db, "articles", slug);
    const snap = await getDoc(docRef);
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  } catch (error) {
    console.error("Error fetching article:", error);
    return null;
  }
};

const fetchArticlesMeta = async (slug = "") => {
  try {
    if (slug) {
      const snap = await getDoc(doc(db, "articlesMeta", slug));
      if (!snap.exists()) return null;

      const data = snap.data();
      if (data.isPublished || auth.currentUser) {
        return { id: snap.id, ...data };
      }
      return null;
    }

    const snapshot = await getDocs(collection(db, "articlesMeta"));
    const all = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    return auth.currentUser ? all : all.filter((a) => a.isPublished);
  } catch (error) {
    console.error("Error fetching articlesMeta:", error);
    return [];
  }
};

//
// 🔹 PUBLIC GETTERS (auto-normalize timestamps)
//
export const getProjects = async () =>
  normalizeTimestamps(await fetchProjects());

export const getSaas = async () => normalizeTimestamps(await fetchSaas());

export const getArticle = async (slug) =>
  normalizeTimestamps(await fetchArticle(slug));

export const getArticlesMeta = async (slug = "") =>
  normalizeTimestamps(await fetchArticlesMeta(slug));

//
// 🔹 CREATE
//
export const addProject = async (project) => {
  if (!auth.currentUser) {
    console.error("User not logged in");
    return null;
  }
  if (!project.title || !project.summary || !project.skills || !project.images) {
    console.error("Missing required fields for project");
    return null;
  }

  try {
    const ref = await addDoc(collection(db, "projects"), {
      ...project,
      timestamp: serverTimestamp(),
    });
    return ref.id;
  } catch (e) {
    console.error("Error adding project:", e);
    return null;
  }
};

export const addSaas = async (saas) => {
  if (!auth.currentUser) {
    console.error("User not logged in");
    return null;
  }
  if (
    !saas.title ||
    !saas.summary ||
    !saas.link ||
    !Array.isArray(saas.images) ||
    saas.images.length !== 1 ||
    !Array.isArray(saas.features) ||
    saas.features.length === 0
  ) {
    console.error("Missing required fields for saas");
    return null;
  }

  try {
    const ref = await addDoc(collection(db, "saas"), {
      ...saas,
      timestamp: serverTimestamp(),
    });
    return ref.id;
  } catch (e) {
    console.error("Error adding saas:", e);
    return null;
  }
};

export const createArticle = async (articleMeta, content) => {
  if (!auth.currentUser) {
    console.error("User not logged in");
    return null;
  }

  if (
    !articleMeta.description ||
    !articleMeta.title ||
    !Array.isArray(articleMeta.tags) ||
    articleMeta.tags.length === 0 ||
    !content
  ) {
    console.error("Missing required fields", articleMeta);
    return null;
  }

  const baseSlug = generateSlug(articleMeta.title);
  let finalSlug = baseSlug;
  let counter = 1;

  while (!(await checkSlugAvailability(finalSlug))) {
    finalSlug = `${baseSlug}-${counter++}`;
  }

  const batch = writeBatch(db);
  const metaRef = doc(db, "articlesMeta", finalSlug);
  const articleRef = doc(db, "articles", finalSlug);

  batch.set(metaRef, { ...articleMeta, slug: finalSlug, timestamp: serverTimestamp() });
  batch.set(articleRef, { slug: finalSlug, content, timestamp: serverTimestamp() });

  try {
    await batch.commit();
    return finalSlug;
  } catch (e) {
    console.error("Error creating article:", e);
    return null;
  }
};

//
// 🔹 UPDATE
//
export const updateProject = async (id, data) => {
  if (!requireAuth("update project")) return false;
  try {
    const ref = doc(db, "projects", id);
    await updateDoc(ref, { ...data, updatedAt: serverTimestamp() });
    return true;
  } catch (e) {
    console.error("Error updating project:", e);
    return false;
  }
};

export const updateSaas = async (id, data) => {
  if (!requireAuth("update saas")) return false;
  try {
    const ref = doc(db, "saas", id);
    await updateDoc(ref, { ...data, updatedAt: serverTimestamp() });
    return true;
  } catch (e) {
    console.error("Error updating saas:", e);
    return false;
  }
};

export const updateArticle = async (slug, data) => {
  if (!requireAuth("update article")) return false;
  try {
    const ref = doc(db, "articles", slug);
    await updateDoc(ref, { ...data, updatedAt: serverTimestamp() });
    return true;
  } catch (e) {
    console.error("Error updating article:", e);
    return false;
  }
};

export const updateArticleMeta = async (slug, data) => {
  if (!requireAuth("update articleMeta")) return false;
  try {
    const ref = doc(db, "articlesMeta", slug);
    await updateDoc(ref, { ...data, updatedAt: serverTimestamp() });
    return true;
  } catch (e) {
    console.error("Error updating articleMeta:", e);
    return false;
  }
};

//
// 🔹 DELETE
//
export const deleteProject = async (id) => {
  if (!requireAuth("delete project")) return false;
  try {
    await deleteDoc(doc(db, "projects", id));
    return true;
  } catch (e) {
    console.error("Error deleting project:", e);
    return false;
  }
};

export const deleteSaas = async (id) => {
  if (!requireAuth("delete saas")) return false;
  try {
    await deleteDoc(doc(db, "saas", id));
    return true;
  } catch (e) {
    console.error("Error deleting saas:", e);
    return false;
  }
};

export const deleteArticle = async (slug) => {
  if (!requireAuth("delete article")) return false;
  try {
    await deleteDoc(doc(db, "articles", slug));
    return true;
  } catch (e) {
    console.error("Error deleting article:", e);
    return false;
  }
};

export const deleteArticleMeta = async (slug) => {
  if (!requireAuth("delete articleMeta")) return false;
  try {
    await deleteDoc(doc(db, "articlesMeta", slug));
    return true;
  } catch (e) {
    console.error("Error deleting articleMeta:", e);
    return false;
  }
};
