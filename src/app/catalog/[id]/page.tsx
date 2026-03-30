import Navbar from "@/components/Navbar";
import CarDetailClient from "@/components/CarDetailClient";


const cars = [
    {
        id: 1,
        name: "Tesla Model 3",
        brand: "Tesla",
        price: 42000,
        mileage: 12000,
        fuel: "Electric",
        transmission: "Automatic",
        year: 2022,
        owner: "1st Owner",
        color: "White",
        images: [
            "https://images.unsplash.com/photo-1552519507-da3b142c6e3d",
            "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6",
            "https://images.unsplash.com/photo-1503376760356-0733aff2307e",
        ],
        features: ["Sunroof", "Bluetooth", "Backup Camera"],
        desc: "Well maintained car with excellent mileage and smooth drive.",
    },
];

export default async function Page({ params }: any) {
    const { id } = await params;

    const car = cars.find((c) => c.id === Number(id));

    if (!car) return <div className="text-white p-20">Not found</div>;

    return (
        <main className="bg-[#0b1b36] text-white min-h-screen">
            <Navbar />

            {/* 👇 move UI into client component */}
            <CarDetailClient car={car} />
        </main>
    );
}