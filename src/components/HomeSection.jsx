import techData from '../assets/data/techData.json'

export default function HomeSection() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 bg-background "
    >
      {/* Foto */}
      <div className="w-40 h-40 md:w-56 md:h-56 overflow-hidden shadow-theme mb-6 md:mb-0 md:mr-10 rounded-full">
        <img
          src="https://lh3.googleusercontent.com/a/ACg8ocJNL2ny_2ZAoPdT6KXEtieC3ltrujCGW71mkhmUziorVvwa1onp=s288-c-no"
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Teks */}
      <div className="text-center md:text-left flex flex-col gap-1 items-center md:items-baseline">
        <h1 className="text-4xl font-bold text-secondary">Welcome To My Portfolio</h1>
        <p className="mt-2 text-lg text-muted">
          I am Fullstack Developer
        </p>
        <div className="text-primary flex items-center gap-3 justify-center">
          {
            techData.map((tech,index) =>(
              <a className="size-9 cursor-pointer hover:scale-110" key={index} href={techData.website}>
                <img className="size-full" src={tech.logo} alt={tech.name} />

              </a>
            ))
          }
        </div>

        <a
          href="#projects"
          className="mt-6 inline-block bg-primary text-background px-5 py-2 rounded-lg shadow hover:bg-secondary w-fit transition"
        >
          View Projects 
        </a>
      </div>
    </section>
  );
}
