export default function Counter({ count }) {
  return <p role="status">{count} film{count > 1 ? 's' : ''}</p>
}
