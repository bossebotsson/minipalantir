'use client';
export default function Sidebar({showAir, setShowAir, showSea, setShowSea, showSpace, setShowSpace}:any) {
  return (
    <div className="panel w-48 p-4 space-y-4">
      <h2 className="text-lg">Layers</h2>
      {[['Air', showAir, setShowAir], ['Sea', showSea, setShowSea], ['Space', showSpace, setShowSpace]].map(([label,val,toggle]: any)=>(
        <label key={label} className="flex items-center space-x-2">
          <input type="checkbox" checked={val} onChange={()=>toggle((v:boolean)=>!v)} />
          <span>{label}</span>
        </label>
      ))}
    </div>
  );
}