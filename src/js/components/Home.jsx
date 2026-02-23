import React from "react";

import Navbar from "./navbar/Navbar";
import Body from "./body/Body";
import Footer from "./Footer";

const Home = () => {
	const menuLinks = [
		{ text: "Home", href: "#" },
		{ text: "About", href: "#about" },
		{ text: "Services", href: "#services" },
		{ text: "Contact", href: "#contact" }
	];

	return (
		<>
			<Navbar brand="Start Bootstrap" menuLinks={menuLinks} />
			<Body />
			<Footer />
		</>
	);
};

export default Home;
