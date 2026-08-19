const PageHeader = ({ title, subtitle, actionButton }) => {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1 text-xs text-gray-500 font-medium leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {actionButton && <div>{actionButton}</div>}
    </div>
  );
};

export default PageHeader;
