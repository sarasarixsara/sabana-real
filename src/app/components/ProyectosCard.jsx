import Button from "./Button";
export default function ProyectosCard({ title, image, price, description, href }) {
  return (
    <div className="border-1 border-colorDark rounded-lg p-4 w-[100%] flex flex-col h-full justify-between">
      <img src={image} alt={title} className="w-full h-48 object-cover rounded-lg" />
      <h3 className="text-xl font-bold ">{title}</h3>
        <p className="text-colorLight font-medium"> {price}</p>
      <p className="text-colorLight  font-extralight">{description}</p>
      <Button className="w-full self-end bottom-0" fullWidth={true} href={href}>Ver más información</Button>
    </div>
  );
}