function Details({ text1, text2 }) {
  return (
    <div className="flex flex-col items-start rounded-md border border-[#E2E2E2] p-4">
      <p className="text-lighttext text-xs">{text1}</p>
      <p className="text-sm font-semibold">{text2}</p>
    </div>
  );
}

export default Details;
