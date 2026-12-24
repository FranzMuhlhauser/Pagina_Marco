'use client';

import React, { useState, useEffect } from 'react';
import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User,
  Auth,
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  getDocs,
  query,
  Firestore,
} from 'firebase/firestore';

// --- INICIO DE LA PARTE CRÍTICA ---
// 1. ESTA ES LA CONFIGURACIÓN QUE CONECTA A LA BASE DE DATOS DE CONTROLMATE
const firebaseConfig = {
  projectId: 'studio-2915048140-8842d',
  appId: '1:217032191386:web:7892ce2f30b8e771e65e23',
  apiKey: 'AIzaSyDaWjbYzpgZX7uq8uw0dhkAk8es7kD-WD4',
  authDomain: 'studio-2915048140-8842d.firebaseapp.com',
  storageBucket: 'studio-2915048140-8842d.appspot.com',
  messagingSenderId: '217032191386',
};
// --- FIN DE LA PARTE CRÍTICA ---


// 2. DEFINE LA ESTRUCTURA DE TUS DATOS (TypeScript)
interface Vehicle {
  id: string;
  marca: string;
  modelo: string;
  ano?: number;
  descripcion?: string;
  imageUrl?: string;
}

// 3. ESTE ES EL COMPONENTE "PUENTE"
export function ConexionControlMate() {
  // Estado para los servicios de Firebase
  const [auth, setAuth] = useState<Auth | null>(null);
  const [db, setDb] = useState<Firestore | null>(null);

  // Estado para la autenticación y los datos
  const [user, setUser] = useState<User | null>(null);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- PASO A: INICIALIZAR FIREBASE (SOLO UNA VEZ) ---
  useEffect(() => {
    // Usamos un nombre único para evitar conflictos si ya existe una app 'default'
    const appName = 'control-mate-app';
    const existingApp = getApps().find(app => app.name === appName);
    const app = existingApp ? existingApp : initializeApp(firebaseConfig, appName);
    
    setAuth(getAuth(app));
    setDb(getFirestore(app));
  }, []);

  // --- PASO B: ESCUCHAR CAMBIOS DE AUTENTICACIÓN ---
  useEffect(() => {
    if (!auth) return;

    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);
        setIsLoading(false);
      },
      (authError) => {
        console.error('Error al escuchar cambios de autenticación:', authError);
        setError('Error al verificar la sesión.');
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, [auth]);

  // --- PASO C: CARGAR DATOS SI EL USUARIO ESTÁ AUTENTICADO ---
  useEffect(() => {
    if (user && db) {
      const fetchVehicles = async () => {
        setIsLoading(true);
        try {
          const vehiclesRef = collection(db, `users/${user.uid}/vehicles`);
          const q = query(vehiclesRef);
          const querySnapshot = await getDocs(q);

          const userVehicles = querySnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          })) as Vehicle[];
          
          setVehicles(userVehicles);
          setError(null);
        } catch (e) {
          console.error("Error al obtener los vehículos: ", e);
          setError("No se pudieron cargar los vehículos. Revisa las reglas de seguridad de Firestore.");
        } finally {
            setIsLoading(false);
        }
      };

      fetchVehicles();
    } else {
      setVehicles([]); // Limpiar vehículos si el usuario cierra sesión
    }
  }, [user, db]);

  // --- MANEJADORES DE EVENTOS ---
  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!auth) return;

    const email = event.currentTarget.email.value;
    const password = event.currentTarget.password.value;
    setError(null);

    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (e: any) {
      console.error('Error al iniciar sesión:', e);
      setError('Email o contraseña incorrectos.');
    }
  };

  const handleLogout = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
    } catch (e) {
      console.error('Error al cerrar sesión:', e);
      setError('No se pudo cerrar la sesión.');
    }
  };
  
  if (isLoading && !user) {
      return <div className="text-center p-8 bg-card rounded-lg shadow-md"><p>Cargando...</p></div>
  }

  // --- RENDERIZADO DEL COMPONENTE (usa clases de Tailwind) ---
  return (
    <div className="p-8 bg-card rounded-lg shadow-md text-card-foreground">
      {!user ? (
        <form onSubmit={handleLogin} className="space-y-4">
          <h2 className="text-xl font-semibold text-center">Iniciar Sesión</h2>
          <div>
            <label htmlFor="email" className="block text-sm font-medium">Email</label>
            <input id="email" name="email" type="email" required className="mt-1 block w-full px-3 py-2 bg-background border border-input rounded-md shadow-sm focus:outline-none focus:ring-ring focus:border-ring" placeholder="tu@email.com" />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium">Contraseña</label>
            <input id="password" name="password" type="password" required className="mt-1 block w-full px-3 py-2 bg-background border border-input rounded-md shadow-sm focus:outline-none focus:ring-ring focus:border-ring" placeholder="••••••••" />
          </div>
           {error && <p className="text-sm text-destructive">{error}</p>}
          <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ring">
            Entrar
          </button>
        </form>
      ) : (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Mis Vehículos</h2>
            <button onClick={handleLogout} className="text-sm font-medium text-primary hover:underline">
              Cerrar Sesión
            </button>
          </div>
           <p className="text-sm text-muted-foreground mb-4">Bienvenido, {user.email}</p>
           {isLoading ? <p>Cargando vehículos...</p> :
            vehicles.length > 0 ? (
              <ul className="space-y-3">
                {vehicles.map((vehicle) => (
                  <li key={vehicle.id} className="p-4 bg-muted/50 rounded-md border">
                    {vehicle.imageUrl && (
                      <img src={vehicle.imageUrl} alt={`${vehicle.marca} ${vehicle.modelo}`} className="w-full h-auto rounded-md mb-4 object-cover max-h-[300px]" />
                    )}
                    <p className="font-semibold">{vehicle.marca} {vehicle.modelo}</p>
                    {vehicle.ano && vehicle.ano > 0 && <p className="text-sm text-muted-foreground">Año: {vehicle.ano}</p>}
                    {vehicle.descripcion && <p className="text-sm text-muted-foreground mt-1">{vehicle.descripcion}</p>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-center text-muted-foreground py-4">No tienes vehículos registrados.</p>
            )
           }
           {error && <p className="text-sm text-destructive mt-4">{error}</p>}
        </div>
      )}
    </div>
  );
}
