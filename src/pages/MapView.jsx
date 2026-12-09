import Canvas from "../components/Canvas"
import { useParams } from "react-router-dom"

export default function MapView() {
  const { mapId } = useParams()

  return (
    <div className="map-view">
      <Canvas mapId={mapId} />
    </div>
  )
}
