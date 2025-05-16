function Buttons({ text }) {
  return (
    <button className="bg-primary border-primary font-montserrat hover:border-orange hover:text-primary cursor-pointer rounded-sm border px-[1.5em] py-[0.625em] text-[0.825rem] font-semibold text-white transition-all duration-300 hover:bg-transparent md:text-[1rem]">
      {text}
    </button>
  );
}

export default Buttons;
