import Link from "next/link";

export default function CarCard({ car }: any) {
    return (
        <Link href={`/catalog/${car.id}`}>
            <div className="group cursor-pointer">

                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-5 bg-zinc-900">
                    <img
                        src={car.img}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                    />
                </div>

                <div className="flex justify-between">
                    <div>
                        <h3 className="text-lg font-bold group-hover:text-orange-400 transition">
                            {car.name}
                        </h3>
                        <p className="text-zinc-500 text-sm">
                            {car.mileage.toLocaleString()} km
                        </p>
                    </div>

                    <span className="font-bold text-lg">
                        ₹{car.price.toLocaleString()}
                    </span>
                </div>

            </div>
        </Link>
    );
}