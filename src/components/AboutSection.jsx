export default function AboutSection() {
  return (
    <section id="about" className="py-16 bg-background">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center">
        
        {/* Foto */}
        <div className="size-40 md:size-56 aspect-square rounded-full overflow-hidden shadow-theme mb-6 md:mb-0 md:mr-10">
          <img
            src="https://lh3.googleusercontent.com/a/ACg8ocJNL2ny_2ZAoPdT6KXEtieC3ltrujCGW71mkhmUziorVvwa1onp=s288-c-no"
            alt="About Me"
            className=" size-full object-cover"
          />
        </div>

        {/* Teks */}
        <div className="md:basis-2/3">
          <h2 className="text-3xl font-bold text-secondary mb-4">About Me</h2>
          <p className="text-muted leading-relaxed">
            Hi, I’m Mertha Santika. I am a passionate web developer specializing in 
            building modern and responsive web applications using React, Vite, and TailwindCSS. 
            I love turning ideas into reality through clean, efficient, and maintainable code.
          </p>
        </div>

      </div>
    </section>
  );
}
