export const Banner = () => {
  return (
    <div className="bg-brand-black text-white py-2 px-4 text-center">
      <p className="text-xs font-medium tracking-wide">
        <span className="text-brand-orange uppercase font-bold mr-2">DEMO MODE:</span> 
        All data is stored locally. Payments are simulated. No real transactions will occur.
      </p>
    </div>
  );
};
