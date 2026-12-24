
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Skeleton } from '@/components/ui/skeleton';
import type { Vehicle } from '@/lib/data';
import { vehicles as fallbackVehicles } from '@/lib/data';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy }from 'firebase/firestore';

const VehicleCard = ({ vehicle }: { vehicle: Vehicle | any }) => {
    const vehicleYear = vehicle.year || vehicle.ano;
    return (
        <Card className="overflow-hidden group bg-white shadow-md">
            <CardHeader className="p-0">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                        src={vehicle.imageUrl || vehicle.image || '/images/placeholder.png'}
                        alt={`${vehicle.make || vehicle.marca} ${vehicle.model || vehicle.modelo}`}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                        loading="lazy"
                    />
                </div>
            </CardHeader>
            <CardContent className="p-4">
                <CardTitle className="text-lg font-bold text-gray-900">
                    {vehicle.make || vehicle.marca} {vehicle.model || vehicle.modelo} {vehicleYear && `(${vehicleYear})`}
                </CardTitle>
                <p className="text-sm text-gray-600">{vehicle.details || vehicle.descripcion}</p>
            </CardContent>
        </Card>
    );
};


const VehicleCardSkeleton = () => (
    <Card className="overflow-hidden group bg-white shadow-md">
        <CardHeader className="p-0">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Skeleton className="w-full h-full" />
            </div>
        </CardHeader>
        <CardContent className="p-4 space-y-2">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
        </CardContent>
    </Card>
);


export const RecentlyArrivedCarousel = () => {
    const firestore = useFirestore();
    
    const publicVehiclesQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'publicVehicles'), orderBy('createdAt', 'desc'));
    }, [firestore]);

    const { data: publicVehicles, isLoading } = useCollection<Vehicle>(publicVehiclesQuery);

    const [vehiclesToShow, setVehiclesToShow] = useState<Vehicle[]>([]);

    useEffect(() => {
        if (!isLoading) {
            if (publicVehicles && publicVehicles.length > 0) {
                setVehiclesToShow(publicVehicles);
            } else {
                setVehiclesToShow(fallbackVehicles);
            }
        }
    }, [publicVehicles, isLoading]);

    if (isLoading) {
        return (
             <Carousel
                opts={{ align: "start" }}
                className="w-full"
            >
                <CarouselContent className="-ml-4">
                    {[...Array(4)].map((_, index) => (
                        <CarouselItem key={index} className="pl-4 basis-4/5 md:basis-1/3 lg:basis-1/4">
                            <VehicleCardSkeleton />
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        );
    }
    
    return (
        <Carousel
            opts={{ align: "start", loop: vehiclesToShow.length > 3 }}
            className="w-full"
        >
            <CarouselContent className="-ml-4">
                {vehiclesToShow.map((vehicle: any) => (
                    <CarouselItem key={vehicle.id} className="pl-4 basis-4/5 md:basis-1/3 lg:basis-1/4">
                        <VehicleCard vehicle={vehicle} />
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 z-10 flex bg-white/70 hover:bg-white sm:flex" />
            <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 z-10 flex bg-white/70 hover:bg-white sm:flex" />
        </Carousel>
    );
};
