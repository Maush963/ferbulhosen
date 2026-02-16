import "./globals.css";

export const metadata = {
  title: "Fer Bulhosen | Coach de Atletas Híbridos",
  description:
    "+10% en tu 1RM y -8% en tu tiempo de carrera en 90 días con el Dual Engine Protocol™. Elimina el Interference Gap que frena tu progreso híbrido.",
  keywords: [
    "coach híbrido",
    "atleta híbrido",
    "fuerza y resistencia",
    "Dual Engine Protocol",
    "entrenamiento híbrido",
    "Fer Bulhosen",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
