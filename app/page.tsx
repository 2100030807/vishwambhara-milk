import Navbar from "@/components/Navbar";
import CityPopup from "@/components/CityPopup";

export default function Home() {
  return (
    <>
      <CityPopup />
      <Navbar />

      <div className="p-10 text-center">
        <h1 className="text-4xl font-bold text-blue-700">
          Welcome to Vishwambhara Milk
        </h1>
        <p className="mt-4 text-lg">
          Premium quality milk, curd & ghee delivered daily in Guntur.
        </p>
      </div>
    </>
  );
}
