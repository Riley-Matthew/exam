import Image from "next/image";
import Layout from "./layout";

import { useEffect } from "react";

export default function Landing() {
  useEffect(() => {
    window.location.href = "./Hero";
  }, []);

  return (
    <div>
      <h1>LINGAGULIGULIGULIGULI WATCHA BUM BINGA BUM</h1>
    </div>
  );
}
