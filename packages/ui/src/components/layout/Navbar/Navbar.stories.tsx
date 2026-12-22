import { Navbar } from ".";
import { Button } from "../../primitives/Button";

const meta = {
  title: "Components/Navbar",
  component: Navbar,
};

export default meta;

export const NavbarStory = () => {
  return (
    <div>
      <Navbar
        logo={<span className="text-lg font-bold">Logo</span>}
        variant="primary"
        navLinks={[
          { name: "home", href: "" },
          { name: "contact", href: "" },
        ]}
        actions={<Button size="medium"> Support</Button>}
      />
    </div>
  );
};
