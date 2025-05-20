function CourseCard({ name, description, list }) {
  console.log(list);
  return (
    <div className="border-[#6A7074 rounded-md border p-4">
      <p className="text-secondary text-lg font-semibold">{name}</p>
      <p className="text-sm text-[#353535]">{description}</p>
      <ul className="text-lighttext list-disc pl-8 text-xs">
        {list.map((item, index) => {
          return <li key={index}>{item}</li>;
        })}
      </ul>
    </div>
  );
}

export default CourseCard;
