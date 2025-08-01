export default function TestimoniosCard({ name, image, testimonial }) {
  return (
    <div className="border-1 border-border rounded-lg p-2 w-full ">
      <div className="flex bg-lightButton rounded-md p-2">
        <img src={image} alt={name} className=" rounded-full mr-6" />
        <p className="text-[20px] font-light font-fancy mt-2">{name}</p>
      </div>
      <p className="mt-1 text-[12px] md:text-[16px]">{testimonial}</p>
    </div>
  );
}
