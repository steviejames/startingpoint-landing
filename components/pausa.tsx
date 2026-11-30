"use client";
import React, { createContext, useContext, useRef } from "react";
import { useInView } from "motion/react";
import { BorderBeam } from "@/components/ui/border-beam";

/* As animações só correm enquanto a secção está no ecrã (ou perto dele).
   Fora de vista, o CSS pára-as via [data-parado] e os componentes que
   animam por JavaScript deixam de ser desenhados. Sem isto, tudo corre
   ao mesmo tempo e a página perde quadros em aparelhos mais lentos. */
const EmVista = createContext(true);
export const useEmVista = () => useContext(EmVista);

export function Pausa({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const emVista = useInView(ref, { margin: "150px 0px" });
  return (
    <div ref={ref} data-parado={emVista ? undefined : ""}>
      <EmVista.Provider value={emVista}>{children}</EmVista.Provider>
    </div>
  );
}

/* BorderBeam que só existe enquanto a secção está à vista */
export function FeixeBorda(props: React.ComponentProps<typeof BorderBeam>) {
  return useEmVista() ? <BorderBeam {...props} /> : null;
}
