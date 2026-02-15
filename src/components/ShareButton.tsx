interface Props {
  level: number
}

export default function ShareButton({ level }: Props) {
  const handleShare = async () => {
    const text = `My social battery is at ${level}% today 🔋${level <= 25 ? ' Send help.' : level <= 50 ? ' Running low...' : ' Still going!'}`
    if (navigator.share) {
      try { await navigator.share({ text }) } catch {}
    } else {
      await navigator.clipboard.writeText(text)
      alert('Copied to clipboard!')
    }
  }

  return (
    <button onClick={handleShare} style={{
      flex: 1,
      padding: '10px',
      borderRadius: 'var(--radius-sm)',
      background: 'var(--accent)',
      color: 'white',
      fontSize: 13,
      fontWeight: 700,
      boxShadow: 'var(--shadow)',
    }}>📤 Share Battery</button>
  )
}
