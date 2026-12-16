import cv from '../assets/Akarsh_Bharadwaj_Gopalam_CV.pdf';

export default function CV() {
  return <a id="cv" href={cv} download>Download CV <span aria-hidden="true">↓</span></a>;
}
