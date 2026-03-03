interface Props {
  label: string;
  onClick: () => void;
  active?: boolean;
}

export default function Button({ label, onClick, active }: Props) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-white transition ${
        active ? "bg-blue-600" : "bg-gray-500 hover:bg-blue-600"
      }`}
    >
      {label}
    </button>
  );
}
