import React from "react";

function Containts({ children }: { children: React.ReactNode }) {
  return (
    <section className="w-[90%] xl:w-[75%] mx-auto mt-30">
     {children}
    </section>
  );
}


export default Containts;
