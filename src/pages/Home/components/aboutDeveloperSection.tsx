import aboutUSImage from "@/assets/aboutUS.png";
 
 export function AboutDeveloperSection() {
   return (
     <div className="grid gap-20 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] xl:gap-24 mt-20 ml-12">
       <div className="flex flex-col gap-12">
         <div className="relative inline-block" style={{ height: "120px" }}>
           <p
             className="absolute left-0 top-0 -rotate-[4deg] text-center font-['Caveat',cursive] text-[82px] font-bold leading-[62px] text-[#EAEAEA] select-none"
             style={{
               transformOrigin: "top left",
               transform: "translateY(0px)", // controla a posição vertical
               zIndex: 1,
             }}
           >
             About US
           </p>
           <p
             style={{
               position: "absolute",
               bottom: "0",
               left: "0",
               zIndex: 2,
               fontWeight: 700,
               fontSize: "2.8rem",
               lineHeight: "1",
               textTransform: "uppercase",
               transform: "translateY(10px)", // menor valor = menos sobreposição
             }}
           >
             <span style={{ color: "#00B6C3" }}>Sobre a </span>
             <span
               style={{
                 background:
                   "linear-gradient(90deg, #9124FF 4.27%, #FF6682 63.34%, #F2E461 113.12%)",
                 backgroundClip: "text",
                 WebkitBackgroundClip: "text",
                 WebkitTextFillColor: "transparent",
               }}
            >
             Desenvolvedora
            </span>
         </p>
        </div>
 
         <div className="flex flex-col gap-4">
           <p className="typo-body-1 text-[var(--outer-space)]">
             Mestranda em Engenharia da Computação pela COPPE/UFRJ, pesquisadora
             em Design de Experiência e Inteligência Artificial.
           </p>
           <p className="typo-body-1 text-[var(--outer-space)]">
             Autora do projeto GenieUX, propõe um modelo de personas cognitivas e
             simulações de UX orientadas por IA, explorando como sistemas
             inteligentes podem compreender e representar o comportamento humano
             dentro de processos de design.
           </p>
         </div>
       </div>
      <div className="flex items-center justify-center">
        <img
          src={aboutUSImage}
          alt="Sobre a desenvolvedora"
          className="w-full"
        />
       </div>
     </div>
   );
 }
