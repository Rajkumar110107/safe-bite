import { NavLink } from 'react-router-dom';

export default function Sidebar() {
    const navItems = [
        { name: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
        { name: 'Sensors', icon: 'sensors', path: '/sensors' },
        { name: 'History', icon: 'history', path: '/history' },
        { name: 'Alerts', icon: 'notifications_active', path: '/alerts' },
        { name: 'AI Insights', icon: 'psychology', path: '/ai-insights' },
    ];

    const sysItems = [
        { name: 'Settings', icon: 'settings', path: '/settings' },
        { name: 'Profile', icon: 'account_circle', path: '/profile' },
        { name: 'About', icon: 'info', path: '/about' }
    ];

    const baseItemClass = "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-slate-400 font-medium hover:bg-white/5 hover:text-primary cursor-pointer group";
    const activeItemClass = "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 relative font-bold text-white bg-primary/10 shadow-[inset_0_0_20px_rgba(0,108,75,0.1)] cursor-pointer before:content-[''] before:absolute before:left-0 before:w-1.5 before:h-6 before:bg-primary before:rounded-full";

    return (
        <aside className="h-screen w-64 fixed left-0 top-0 bg-[#0f172a] shadow-[4px_0_24px_rgba(0,0,0,0.2)] flex flex-col py-8 px-4 z-50 border-r border-white/5">
            <div className="mb-12 px-2">
                <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-container flex items-center justify-center shadow-lg shadow-primary/20 group-hover:rotate-12 transition-transform duration-500">
                        <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>biotech</span>
                    </div>
                    <div>
                        <h1 className="text-xl font-black text-white tracking-tighter font-headline">SafeBite <span className="text-primary italic">AI</span></h1>
                        <p className="text-[9px] uppercase tracking-[0.2em] text-slate-500 font-bold font-headline">Intelligence Core</p>
                    </div>
                </div>
            </div>
            
            <nav className="flex-1 space-y-1">
                {navItems.map((item) => (
                    <NavLink 
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) => isActive ? activeItemClass : baseItemClass}
                    >
                        {({ isActive }) => (
                            <>
                                <span className="material-symbols-outlined" style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}>{item.icon}</span>
                                <span className="font-['Manrope'] tracking-tight">{item.name}</span>
                            </>
                        )}
                    </NavLink>
                ))}

                <div className="pt-8 pb-4">
                    <p className="px-4 text-[11px] font-bold text-on-surface-variant/40 uppercase tracking-widest">System</p>
                </div>

                {sysItems.map((item) => (
                    <NavLink 
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) => isActive ? activeItemClass : baseItemClass}
                    >
                        {({ isActive }) => (
                            <>
                                <span className="material-symbols-outlined" style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}>{item.icon}</span>
                                <span className="font-['Manrope'] tracking-tight">{item.name}</span>
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            <div className="mt-auto px-2">
                <button className="w-full py-4 rounded-full bg-gradient-to-r from-primary to-primary-container text-white font-bold shadow-lg shadow-primary/20 scale-[0.98] active:scale-95 transition-transform flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-[20px]">shield_with_heart</span>
                    Run Safety Audit
                </button>
            </div>
        </aside>
    );
}
