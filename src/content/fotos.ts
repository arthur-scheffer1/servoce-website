/**
 * Fotos do site. Para trocar ou adicionar uma foto do espaço,
 * coloque o arquivo em src/assets/fotos/espaco/ e inclua um item na lista abaixo.
 */
import type { StaticImageData } from "next/image";

import recepcao from "@/assets/fotos/espaco/recepcao.jpg";
import salaDeEspera from "@/assets/fotos/espaco/sala-de-espera.jpg";
import salaAdultos1 from "@/assets/fotos/espaco/sala-adultos-1.jpg";
import salaAdultos2 from "@/assets/fotos/espaco/sala-adultos-2.jpg";
import salaInfantil1 from "@/assets/fotos/espaco/sala-infantil-1.jpg";
import salaInfantil2 from "@/assets/fotos/espaco/sala-infantil-2.jpg";
import salaInfantil3 from "@/assets/fotos/espaco/sala-infantil-3.jpg";
import luanaMartins from "@/assets/fotos/equipe/luana-martins.jpg";
import francieliZorzi from "@/assets/fotos/equipe/francieli-zorzi.jpg";
import psicologaClinica from "@/assets/fotos/equipe/psicologa-clinica.jpg";
import neuropsicologa from "@/assets/fotos/equipe/neuropsicologa.jpg";
import psicopedagoga from "@/assets/fotos/equipe/psicopedagoga.jpg";

export type Foto = { src: StaticImageData; alt: string; legenda: string };

export const fotosEspaco: Foto[] = [
  {
    src: recepcao,
    legenda: "Recepção",
    alt: "Corredor de entrada da clínica, com a logo da Ser Você na parede, poltronas e uma planta",
  },
  {
    src: salaAdultos1,
    legenda: "Sala de atendimento",
    alt: "Sala de atendimento com sofá cinza, poltrona, tapete felpudo e luminária de luz quente",
  },
  {
    src: salaInfantil1,
    legenda: "Sala infantil",
    alt: "Sala infantil com estantes de jogos e brinquedos, tapete de números e mesa branca",
  },
  {
    src: salaDeEspera,
    legenda: "Sala de espera",
    alt: "Poltrona clara ao lado de uma planta, com a frase da clínica na parede ao fundo",
  },
  {
    src: salaAdultos2,
    legenda: "Sala de atendimento",
    alt: "Sala de atendimento com sofá, almofadas, mesa branca e um quadro colorido na parede",
  },
  {
    src: salaInfantil2,
    legenda: "Sala infantil",
    alt: "Mesa de atendimento infantil com cadeiras brancas, estrelas e quadrinhos de bichos na parede",
  },
  {
    src: salaInfantil3,
    legenda: "Sala infantil",
    alt: "Canto de brincar com estante de brinquedos, luz neon azul e estrelas nas paredes",
  },
];

/** Foto principal do topo do site e da seção "Sobre" */
export const fotoHero = fotosEspaco[0];
export const fotoSobre = fotosEspaco[3];

export const fotosEquipe = { luanaMartins, francieliZorzi, psicologaClinica, neuropsicologa, psicopedagoga };
