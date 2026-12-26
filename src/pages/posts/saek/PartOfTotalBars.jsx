// Horizontal bars showing a part inside a total, one row per label. It is a real
// table, so the numbers beside the bars are also what screen readers get.
//
// rows: [{ label, part, total }], drawn in the order given.
// Colors accept any CSS color or variable.
const PartOfTotalBars = ({
  rows,
  caption,
  rowHeading,
  partHeading,
  totalHeading,
  rateHeading,
  partColor = "#377d11",
  totalColor = "#c9ccc6",
}) => {
  const max = Math.max(...rows.map((r) => r.total));
  const width = (value) => ({ width: `${(value / max) * 100}%` });

  return (
    <table className="part-bars" style={{ "--part": partColor, "--total": totalColor }}>
      <caption>{caption}</caption>
      <thead>
        <tr>
          <th scope="col">{rowHeading}</th>
          <td className="part-bars-plot" />
          <th scope="col"><span className="part-bars-key part-bars-key--part" />{partHeading}</th>
          <th scope="col"><span className="part-bars-key part-bars-key--total" />{totalHeading}</th>
          <th scope="col">{rateHeading}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label}>
            <th scope="row">{r.label}</th>
            <td className="part-bars-plot" aria-hidden="true">
              <div className="part-bars-track">
                <div className="part-bars-total" style={width(r.total)} />
                <div className="part-bars-part" style={width(r.part)} />
              </div>
            </td>
            <td>{r.part}</td>
            <td>{r.total}</td>
            <td className="part-bars-rate">{((r.part / r.total) * 100).toFixed(1)}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default PartOfTotalBars;
