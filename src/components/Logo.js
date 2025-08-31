import Link from "next/link";
import React from "react";


const Logo = () => {
  return (
    <div className="flex items-center justify-center mt-2 text-primary dark:text-primaryDark text-xl font-bold">
      <Link href="/">
        Iammrverma
      </Link>
    </div>
  );
};

export default Logo;
