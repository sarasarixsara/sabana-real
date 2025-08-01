import proyectos from "../data/proyectos";
import Testimonios from "../components/Testimonios";
import ImageContainer from "../components/ImageContainer";
import Fotos from "../components/Fotos";
import Heading from "../components/Heading";
import Button from "../components/Button";
export async function generateStaticParams() {
  return proyectos.map((p) => ({
    proyecto: p.href.replace("/", ""), // extrae el nombre de la ruta
  }));
}

const fotos = [
  {
    foto: "/fondo.png",
  },
  {
    foto: "/fondo.png",
  },
  {
    foto: "/fondo.png",
  },
];
export default async function ProyectoPage({ params }) {
  const { proyecto } = await params;
  const proyectoData = proyectos.find(
    (p) => p.href.replace("/", "") === proyecto
  );
  if (!proyectoData) return <div>Proyecto no encontrado</div>;
  return (
    <div className="pb-4">
      <Heading>{proyectoData.title}</Heading>
      <ImageContainer children={proyectoData.image} size={"large"} />
      <div className="px-4 md:px-12 md:pt-12 pt-6 flex flex-col ">
        <p className="md:font-medium md:text-[32px] text-colorLight font-regular text-[24px] mb-8">
          Desde: {proyectoData.price}
        </p>
        <div className="md:flex md:flex-row md:justify-around flex flex-col gap-4">
          <div>
            <p className="font-semibold md:text-[26px] text-[20px] mb-2">
              Descripción del proyecto
            </p>
            <ul className="list-disc pl-4 text-colorLight md:text-[20px] text-[14px]">
              <li>Libre construcción</li>
              <li>Financiación directa sin intereses</li>
              <li>Sin estudio en datacrédito</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold md:text-[26px] text-[20px] mb-2">
              Especificaciones
            </p>
            <ul>
              <li>Tamaño: 500m²</li>
              <li>Ubicación: Tolima</li>
            </ul>
          </div>
        </div>
      </div>
      <Fotos fotos={fotos.map((f) => f.foto)} />
      <Testimonios testimonios={proyectoData.testimonios} title="Comentarios" />
      <div className="px-4 md:px-12 w-[30%] flex justify-center mx-auto pb-4">
        <Button href="/" fullWidth={true}>
          Separar lote
        </Button>
      </div>
    </div>
  );
}
