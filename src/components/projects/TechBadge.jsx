function TechBadge({ tech }) {
  return (
    <span className="rounded-full bg-blue-600/20 px-3 py-1 text-sm text-blue-400">
      {tech}
    </span>
  );
}

export default TechBadge;