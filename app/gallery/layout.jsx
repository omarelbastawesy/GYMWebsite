// app/gallery/layout.jsx

export const metadata = {
  title: "GYM Website | Gallery",
  description: "Explore our gallery showcasing workouts, training, and fitness success stories.",
};

export default function GalleryLayout({ children }) {
  return (
    <div>
      {/* You can add common layout elements here */}
      {children}
    </div>
  );
}
