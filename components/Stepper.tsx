export default function Stepper({ step }: { step: number }) {
  return (
    <div className="flex justify-center gap-4 my-4">
      {[1, 2, 3].map((s) => (
        <div
          key={s}
          className={`w-8 h-8 rounded-full flex items-center justify-center border
          ${s <= step ? "bg-red-300 font-bold" : "bg-white"}`}
        >
          {s}
        </div>
      ))}
    </div>
  );
}
