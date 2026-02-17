import "./EmptyTable.css";

export default function EmptyTable() {
  return (
    <tr>
      <td colSpan={5}>
        <p className="empty-text">No users found!</p>
      </td>
    </tr>
  );
}
