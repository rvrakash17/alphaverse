import Button from "./Button";

const Newsletter = () => (
  <section className="bg-blue-600 dark:bg-blue-800 text-white py-16">
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
      <p className="text-lg mb-6 max-w-2xl mx-auto">Stay up-to-date with our latest news, tech insights, and product updates. Join our community of innovators.</p>
      <form className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full sm:w-80 px-4 py-3 rounded-full text-gray-800 focus:outline-none bg-white"
        />
        <Button className="w-full sm:w-auto" primary={false} onClick={(e) => e.preventDefault()}>Subscribe</Button>
      </form>
    </div>
  </section>
);
export default Newsletter;