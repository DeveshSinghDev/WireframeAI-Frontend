import Price from "../components/Price";
import Navbar from "../components/Navbar";


function Pricing() {
    return (
        <section>
            <div>
                <Navbar />
            </div>
            <div className="mt-20">
                <Price />
            </div>
        </section>
    )
}
export default Pricing;