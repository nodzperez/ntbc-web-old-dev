import {cn} from "@/lib/utils";
import {Footer} from "@/components/footer";
import {Hero} from "@/components/hero";
import {ContactForm} from "@/components/forms/contact";

export default async function page() {
  const contactInfo = {
    title: "contact us",
    image: "/images/contact/hero.jpg",
  };

  return (
    <>
      <div>
        <div className="bg-no-repeat bg-cover bg-bottom bg-[url('/images/brown-lines.png')]">
          <Hero image={contactInfo.image} title={contactInfo.title} />
          <div
            className={cn(
              "flex flex-col container mx-auto",
              "gap-[57px] px-[20px] py-[60px]",
              "md:gap-[40px] md:p-[100px] md:items-stretch"
            )}
          >
            <ContactForm />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
