function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-12">
      <h2 className="mb-3 text-4xl font-bold md:text-5xl">
        {title}
      </h2>

      {subtitle && (
        <p className="max-w-2xl text-gray-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;