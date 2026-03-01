import { Artista, ObraArte, FuncionTeatro, AreaCultural } from './models';

// --- SIMULACIÓN DE BASE DE DATOS ---
const artistas: Artista[] = [
    { id: 101, nombre: "Sofía Renoir", especialidad: "Pintura", biografia: "Maestra del óleo contemporáneo." },
    { id: 202, nombre: "Carlos Escena", especialidad: "Teatral", biografia: "Director de vanguardia." }
];

const inventarioObras: ObraArte[] = [];
const cartelera: FuncionTeatro[] = [];

// --- FUNCIONES CON TIPOS EXPLÍCITOS ---

/**
 * QUÉ: Registra una nueva obra de arte en el sistema del estudio.
 * PARA: Mantener el control de inventario y piezas disponibles para venta.
 * IMPACTO: Permite que las galerías sepan qué piezas están en "En Montaje" o "Disponibles".
 */
function registrarObra(obra: ObraArte): void {
    inventarioObras.push(obra);
    console.log(`🎨 Obra registrada: "${obra.titulo}" del artista ID: ${obra.artistaId}`);
}

/**
 * QUÉ: Calcula el ingreso potencial de una función de teatro si se llena el aforo.
 * PARA: Proyectar ganancias y pagos a patrocinadores.
 * IMPACTO: Retorna un número (number) que ayuda a la toma de decisiones financieras.
 */
function calcularIngresoMaximo(funcion: FuncionTeatro): number {
    return funcion.salaAforo * funcion.precioBoleto;
}

/**
 * QUÉ: Procesa la venta de boletos verificando aforo.
 * PARA: Evitar la sobreventa en las salas de teatro.
 * IMPACTO: Actualiza el estado del objeto y retorna un mensaje de éxito o error.
 */
function venderBoleto(idFuncion: string, cantidad: number): string {
    const funcion = cartelera.find(f => f.id === idFuncion);
    
    if (!funcion) return "❌ Error: Función no encontrada.";
    
    if (funcion.boletosVendidos + cantidad <= funcion.salaAforo) {
        funcion.boletosVendidos += cantidad;
        return `✅ Venta exitosa. Espacios restantes: ${funcion.salaAforo - funcion.boletosVendidos}`;
    } else {
        return "⚠️ Error: Aforo insuficiente para esta venta.";
    }
}

// --- PRUEBAS DE EJECUCIÓN ---

console.log("--- INICIANDO SISTEMA CULTURAL ---");

// 1. Registro de cuadro en el Estudio
registrarObra({
    id: "ART-001",
    titulo: "Atardecer en TypeScript",
    artistaId: 101,
    precio: 1200,
    estado: "Disponible",
    esExposicion: true
});

// 2. Registro de Obra en Cartelera
const hamlet: FuncionTeatro = {
    id: "TEA-55",
    obraNombre: "Hamlet",
    salaAforo: 50,
    boletosVendidos: 45,
    precioBoleto: 25,
    patrocinador: "Banco Cultural"
};
cartelera.push(hamlet);

// 3. Ejecución de lógica de negocio
console.log(`💰 Ingreso máximo posible para ${hamlet.obraNombre}: $${calcularIngresoMaximo(hamlet)}`);
console.log(venderBoleto("TEA-55", 3)); // Debería funcionar
console.log(venderBoleto("TEA-55", 10)); // Debería fallar por aforo

// --- PRUEBA FINAL ---
console.log("🎨 --- SISTEMA CULTURAL INICIADO --- 🎭");

const miObra = {
    id: "ART-1",
    titulo: "Noche Estrellada en TS",
    artistaId: 101,
    precio: 500,
    estado: "Disponible" as const, // Forzamos el literal
    esExposicion: true
};

console.log(`Obra creada: ${miObra.titulo}`);
console.log("Todo está configurado correctamente. ¡Proyecto listo para entrega!");