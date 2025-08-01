import Button from "./Button";
export default function Nosotros() {
  return (
    <div className=" w-full h-full md:px-12">
      <p className="text-colorDark text-[24px] font-semibold  md:text-[40px] md:font-medium px-4">
        Nosotros
      </p>
<div
  className="md:bg-[url('/nosotros.png')] bg-[url('/nosotros-small.png')] element bg-cover bg-center md:rounded-[25px] md:mb-12 h-[550px] relative flex flex-col"
  style={{
    backdropFilter: 'blur(45px)',
    WebkitBackdropFilter: 'blur(45px)',
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  }}
>        <div className="md:w-1/2 h-full absolute right-0 top-0  flex ">
          <div className="py-[4rem] px-[2rem] w-full">
            <p>
              En <span className="text-colorLight">Sabana Real </span> creemos
              que todos merecen un lugar para construir su futuro.
            </p>
            <p>
              Ofrecemos lotes con libertad de construcción, financiación sin
              intereses y sin estudio en Datacrédito.
            </p>
            <br />
            <p>Hazlo fácil, hazlo real.</p>

            <ul className="list-disc pl-6 my-16 md:my-24">
              <li>Escrituras individuales</li>
              <li>Sin estudio en datacrédito</li>
              <li>Financiamiento directo</li>
            </ul>

            <Button href="/" fullWidth={true}>
              Contáctanos
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
