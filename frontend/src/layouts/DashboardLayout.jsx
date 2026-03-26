import { Link, Outlet, useLocation } from "react-router-dom";
import { FiHome, FiUsers, FiMusic, FiSettings, FiLogOut } from "react-icons/fi";
import MusicPlayer from "../components/player/MusicPlayer";

export default function DashboardLayout(){
  const loc = useLocation();
  const menu = [
    {label: 'Overview', to:'/dashboard', icon: <FiHome />},
    {label: 'Artists', to:'/dashboard/artists', icon: <FiMusic />},
    {label: 'Clients', to:'/dashboard/clients', icon: <FiUsers />},
    {label: 'Settings', to:'/dashboard/settings', icon: <FiSettings />},
  ];

  return (
    <div className="app-flex">
      <aside className="sidebar">
        <div className="brand">
          <div style={{width:44,height:44,borderRadius:10,background:'linear-gradient(135deg,var(--accent),var(--accent-alt))',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700}}>AP</div>
          <div>
            <div style={{fontSize:14}}>ArtPay</div>
            <div style={{fontSize:12,color:'var(--muted)'}}>Artists platform</div>
          </div>
        </div>

        <div className="nav-section">
          <div className="nav-title">Main</div>
          {menu.slice(0,2).map(item => (
            <Link key={item.to} to={item.to} className={`nav-link ${loc.pathname === item.to ? 'active' : ''}`}>
              <div style={{width:22}}>{item.icon}</div>
              <div>{item.label}</div>
            </Link>
          ))}
        </div>

        <div className="nav-section">
          <div className="nav-title">Management</div>
          {menu.slice(2).map(item => (
            <Link key={item.to} to={item.to} className={`nav-link ${loc.pathname === item.to ? 'active' : ''}`}>
              <div style={{width:22}}>{item.icon}</div>
              <div>{item.label}</div>
            </Link>
          ))}
        </div>

        <div className="sidebar-footer">
          <div style={{display:'flex',gap:12,alignItems:'center'}}>
            <img src="https://i.pravatar.cc/40" style={{width:40,height:40,borderRadius:8}} />
            <div>
              <div style={{fontSize:13}}>Admin</div>
              <div style={{fontSize:12,color:'var(--muted)'}}>admin@artpay.com</div>
            </div>
          </div>

          <div style={{marginTop:12}}>
            <button style={{width:'100%',padding:10, borderRadius:8, background:'transparent', color:'var(--text)', border:'1px solid rgba(255,255,255,0.03)'}}>Account</button>
            <button style={{width:'100%',padding:10, borderRadius:8, marginTop:8, background:'var(--accent)', color:'#042018', border:'none'}}>Upgrade</button>
            <button style={{width:'100%',padding:10, borderRadius:8, marginTop:8, background:'transparent', color:'var(--muted)', border:'none'}}> <FiLogOut /> Logout</button>
          </div>
        </div>
      </aside>

      <div className="main-area">
        <header className="header">
          <div style={{display:'flex',gap:12,alignItems:'center'}}>
            <input className="search" placeholder="Search artists, tracks, users..." />
          </div>

          <div className="right">
            <div style={{textAlign:'right',marginRight:8}}>
              <div style={{fontSize:13}}>Admin</div>
              <div style={{fontSize:12,color:'var(--muted)'}}>artpay@admin.com</div>
            </div>
            <img src="https://i.pravatar.cc/40" style={{width:44,height:44,borderRadius:8}} />
          </div>
        </header>

        <MusicPlayer />
        
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
