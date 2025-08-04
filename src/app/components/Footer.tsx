export default function Footer() {
  return (
    <footer className="font-[Open-Sans] absolute bottom-0 left-0 right-0 z-10 bg-gray-200 backdrop-blur-sm h-10 flex items-center justify-center text-gray-800">
      <p className="text-sm text-gray-600">
        © {new Date().getFullYear()} | Designed & Developed by Manuel L.
        Camarena.
      </p>
    </footer>
  );
}
