const Meeting = async ({ params }: { params: { id: string } | Promise<{ id: string }> }) => {
  const resolvedParams = await params
  return (
    <div>Meeting Room: #{resolvedParams.id}</div>
  )
}

export default Meeting