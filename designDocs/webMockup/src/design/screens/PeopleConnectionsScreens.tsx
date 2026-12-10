import {
  ArrowLeft,
  Ban,
  Check,
  Compass,
  MessageCircle,
  Network,
  Phone,
  QrCode,
  Search,
  ShieldAlert,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react'
import {
  AvatarCircle,
  BottomNavBar,
  GestureNavBar,
  PhoneScreen,
  SpecText,
  StatusBar,
  inspectAttrs,
} from '../components/MobilePrimitives'
import { DARK_PALETTE, LIGHT_PALETTE, type ThreadlyPalette } from '../tokens'

function PeopleHeaderWithTabs({
  artboardId,
  activeSubTab,
  searchPlaceholder,
  palette: p,
}: {
  artboardId: string
  activeSubTab: 'connections' | 'discover'
  searchPlaceholder: string
  palette: ThreadlyPalette
}) {
  return (
    <>
      <div style={{ height: 54, padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <SpecText id={`${artboardId}-hdr`} name="People Tab Title" variant="brandTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
          People
        </SpecText>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: p.surfaceSecondary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <QrCode size={17} color={p.textPrimary} />
          </div>
          <div style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: p.brandPrimary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <UserPlus size={17} color="#FFFFFF" />
          </div>
        </div>
      </div>

      {/* Sub-Tabs: Connections | Discover */}
      <div
        {...inspectAttrs({
          id: `${artboardId}-subtabs`,
          name: 'People Sub-Tab Strip',
          role: 'row',
          bgToken: p.bgCanvasToken,
          borderToken: p.borderHairlineToken,
          sizeHint: 'fillMaxWidth × 42 dp',
        })}
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          height: 42,
          borderBottom: `1px solid ${p.borderHairline}`,
          backgroundColor: p.bgCanvas,
          flexShrink: 0,
        }}
      >
        {[
          { key: 'connections' as const, label: 'Connections (42)' },
          { key: 'discover' as const, label: 'Discover' },
        ].map((tab) => {
          const isActive = activeSubTab === tab.key
          return (
            <div
              key={tab.key}
              {...inspectAttrs({
                id: `${artboardId}-subtab-${tab.key}`,
                name: `${tab.label} Tab`,
                role: 'button',
                sizeHint: '50% × 42 dp',
              })}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                borderBottom: isActive ? `2.5px solid ${p.brandPrimary}` : '2.5px solid transparent',
              }}
            >
              {tab.key === 'discover' && <Compass size={14} color={isActive ? p.brandPrimary : p.textSecondary} />}
              <SpecText
                id={`${artboardId}-subtab-lbl-${tab.key}`}
                name={tab.label}
                variant="labelMedium"
                color={isActive ? p.brandPrimary : p.textSecondary}
                colorToken={isActive ? p.brandPrimaryToken : p.textSecondaryToken}
              >
                {tab.label}
              </SpecText>
            </div>
          )
        })}
      </div>

      {/* Search Bar */}
      <div style={{ padding: '10px 14px', backgroundColor: p.bgCanvas, borderBottom: `1px solid ${p.borderHairline}`, flexShrink: 0 }}>
        <div style={{ height: 38, borderRadius: 12, backgroundColor: p.surfaceSecondary, padding: '0 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Search size={16} color={p.textTertiary} />
          <SpecText id={`${artboardId}-srch`} name="Search Placeholder" variant="bodyPreview" color={p.textTertiary} colorToken={p.textTertiaryToken}>
            {searchPlaceholder}
          </SpecText>
        </div>
      </div>
    </>
  )
}

// ---------------------------------------------------------------------------
// 1. Populated People / Connections Tab (Light & Dark)
// ---------------------------------------------------------------------------
function PeopleConnectionsTabBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  const onlineNow = [
    { id: 'o1', name: 'Maya', i: 'ML', c: '#4F46E5' },
    { id: 'o2', name: 'Arjun', i: 'AP', c: '#0D9488' },
    { id: 'o3', name: 'Elena', i: 'ER', c: '#DB2777' },
    { id: 'o4', name: 'Marcus', i: 'MV', c: '#D97706' },
    { id: 'o5', name: 'Noah', i: 'NK', c: '#7C3AED' },
  ]
  const directory = [
    { id: 'd1', name: 'Arjun Patel', handle: '@arjun.patel • Mobile Eng', i: 'AP', c: '#0D9488', online: true },
    { id: 'd2', name: 'Elena Rostova', handle: '@elena.r • Design Lead', i: 'ER', c: '#DB2777', online: true },
    { id: 'd3', name: 'Marcus Vance', handle: '@marcus.v • Backend', i: 'MV', c: '#D97706', online: false },
    { id: 'd4', name: 'Maya Lin', handle: '@maya.lin • Product UI', i: 'ML', c: '#4F46E5', online: true },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={`People / Connections Tab (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <PeopleHeaderWithTabs
        artboardId={artboardId}
        activeSubTab="connections"
        searchPlaceholder="Search connections or @userid..."
        palette={p}
      />

      <div className="phone-scroll-area" style={{ flex: 1, backgroundColor: p.surfacePrimary, padding: 14, display: 'flex', flexDirection: 'column', gap: 12, overflowY: 'auto' }}>
        {/* Pending Requests Banner */}
        <div
          {...inspectAttrs({ id: `${artboardId}-req-card`, name: 'Connection Requests Banner', role: 'surface', bgToken: p.surfaceElevatedToken, borderToken: p.brandPrimaryToken, sizeHint: 'fillMaxWidth × 62 dp' })}
          style={{
            borderRadius: 16,
            backgroundColor: p.surfaceElevated,
            border: `1px solid ${p.borderHairline}`,
            padding: '10px 12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 38, height: 38, borderRadius: 12, backgroundColor: p.threadAccentBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <UserCheck size={18} color={p.brandPrimary} />
            </div>
            <div>
              <SpecText id={`${artboardId}-req-t`} name="Requests Title" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                Connection Requests
              </SpecText>
              <SpecText id={`${artboardId}-req-s`} name="Requests Subtitle" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                3 incoming • Sana Tariq & 2 others
              </SpecText>
            </div>
          </div>
          <div style={{ padding: '3px 9px', borderRadius: 999, backgroundColor: p.brandPrimary }}>
            <SpecText id={`${artboardId}-req-cnt`} name="Count Badge" variant="badge" color="#FFFFFF">
              3 New
            </SpecText>
          </div>
        </div>

        {/* Active Now Strip */}
        <div>
          <SpecText id={`${artboardId}-act-lbl`} name="Online Header" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken} style={{ marginBottom: 8 }}>
            ACTIVE NOW (5)
          </SpecText>
          <div style={{ display: 'flex', gap: 14 }}>
            {onlineNow.map((o) => (
              <div key={o.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <AvatarCircle id={`${artboardId}-on-${o.id}`} name={o.name} initials={o.i} bgColor={o.c} size={46} online palette={p} />
                <SpecText id={`${artboardId}-onn-${o.id}`} name={o.name} variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                  {o.name}
                </SpecText>
              </div>
            ))}
          </div>
        </div>

        {/* Connections Directory */}
        <div>
          <SpecText id={`${artboardId}-dir-lbl`} name="Directory Header" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken} style={{ marginBottom: 8 }}>
            ALL CONNECTIONS (42)
          </SpecText>
          <div style={{ borderRadius: 16, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, overflow: 'hidden' }}>
            {directory.map((d, idx) => (
              <div key={d.id} style={{ padding: '10px 12px', borderTop: idx > 0 ? `1px solid ${p.borderHairline}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <AvatarCircle id={`${artboardId}-dav-${d.id}`} name={d.name} initials={d.i} bgColor={d.c} size={40} online={d.online} palette={p} />
                  <div>
                    <SpecText id={`${artboardId}-dn-${d.id}`} name="Contact Name" variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
                      {d.name}
                    </SpecText>
                    <SpecText id={`${artboardId}-dh-${d.id}`} name="Handle & Role" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                      {d.handle}
                    </SpecText>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 10, backgroundColor: p.surfacePrimary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Phone size={15} color={p.brandPrimary} />
                  </div>
                  <div style={{ width: 32, height: 32, borderRadius: 10, backgroundColor: p.threadAccentBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MessageCircle size={15} color={p.brandPrimary} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNavBar artboardId={artboardId} activeTab="contacts" palette={p} />
      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function PeopleConnectionsTabLightScreen() {
  return <PeopleConnectionsTabBase artboardId="people-tab-light" palette={LIGHT_PALETTE} />
}
export function PeopleConnectionsTabDarkScreen() {
  return <PeopleConnectionsTabBase artboardId="people-tab-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 1b. People Discover Tab (Unified 2nd & 3rd Degree Tags + Mutuals Info)
// ---------------------------------------------------------------------------
function PeopleDiscoverTabBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'

  const filters = [
    { id: 'all', label: 'All (14)', active: true },
    { id: '2nd', label: '2nd Degree', active: false },
    { id: '3rd', label: '3rd Degree', active: false },
    { id: 'mutuals', label: 'Most Mutuals', active: false },
  ]

  const discoverPeople = [
    {
      id: 'dp1',
      name: 'Sana Tariq',
      handle: '@sana.t • Product Designer',
      init: 'ST',
      bg: '#0284C7',
      degree: '2nd' as const,
      mutualAvatars: [
        { i: 'ML', c: '#4F46E5' },
        { i: 'AP', c: '#0D9488' },
      ],
      mutualText: '3 mutuals: Maya Lin, Arjun Patel +1',
    },
    {
      id: 'dp2',
      name: 'Kiran Rao',
      handle: '@kiran.rao • Audio Systems Eng',
      init: 'KR',
      bg: '#7C3AED',
      degree: '3rd' as const,
      mutualAvatars: [{ i: 'ER', c: '#DB2777' }],
      mutualText: '1 mutual bridge via Elena Rostova',
    },
    {
      id: 'dp3',
      name: 'Devon Brooks',
      handle: '@devon.b • Android Architect',
      init: 'DB',
      bg: '#059669',
      degree: '2nd' as const,
      mutualAvatars: [
        { i: 'AP', c: '#0D9488' },
        { i: 'MV', c: '#D97706' },
      ],
      mutualText: '2 mutuals: Arjun Patel, Marcus Vance',
    },
    {
      id: 'dp4',
      name: 'Nadia Chen',
      handle: '@nadia.c • Kotlin Multiplatform',
      init: 'NC',
      bg: '#DB2777',
      degree: '3rd' as const,
      mutualAvatars: [{ i: 'ML', c: '#4F46E5' }],
      mutualText: 'Via Maya Lin’s network • 1 mutual bridge',
    },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={`People / Discover Tab (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <PeopleHeaderWithTabs
        artboardId={artboardId}
        activeSubTab="discover"
        searchPlaceholder="Find connections of connections..."
        palette={p}
      />

      <div className="phone-scroll-area" style={{ flex: 1, backgroundColor: p.surfacePrimary, padding: 14, display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto' }}>
        {/* Filter Tag Chips */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'nowrap', overflowX: 'hidden' }}>
          {filters.map((f) => (
            <div
              key={f.id}
              {...inspectAttrs({
                id: `${artboardId}-flt-${f.id}`,
                name: `${f.label} Filter Chip`,
                role: 'chip',
                bgToken: f.active ? p.brandPrimaryToken : p.surfaceElevatedToken,
                borderToken: f.active ? p.brandPrimaryToken : p.borderHairlineToken,
                sizeHint: 'wrapContent × 28 dp',
              })}
              style={{
                height: 28,
                padding: '0 10px',
                borderRadius: 999,
                backgroundColor: f.active ? p.brandPrimary : p.surfaceElevated,
                border: f.active ? 'none' : `1px solid ${p.borderHairline}`,
                display: 'inline-flex',
                alignItems: 'center',
                flexShrink: 0,
              }}
            >
              <SpecText
                id={`${artboardId}-flt-t-${f.id}`}
                name={f.label}
                variant="badge"
                color={f.active ? '#FFFFFF' : p.textSecondary}
                colorToken={f.active ? p.brandOnPrimaryToken : p.textSecondaryToken}
              >
                {f.label}
              </SpecText>
            </div>
          ))}
        </div>

        {/* Combined 2nd & 3rd Degree Discover Cards */}
        {discoverPeople.map((person) => {
          const isSecond = person.degree === '2nd'
          const tagBg = isSecond
            ? isDark
              ? 'rgba(99, 102, 241, 0.22)'
              : '#EEF2FF'
            : isDark
              ? 'rgba(139, 92, 246, 0.18)'
              : '#F5F3FF'
          const tagText = isSecond
            ? isDark
              ? '#A5B4FC'
              : '#4338CA'
            : isDark
              ? '#DDD6FE'
              : '#6D28D9'

          return (
            <div
              key={person.id}
              {...inspectAttrs({
                id: `${artboardId}-card-${person.id}`,
                name: `${person.name} Discover Card (${person.degree})`,
                role: 'surface',
                bgToken: p.surfaceElevatedToken,
                borderToken: p.borderHairlineToken,
                sizeHint: 'fillMaxWidth × wrapContent',
              })}
              style={{
                borderRadius: 16,
                backgroundColor: p.surfaceElevated,
                border: `1px solid ${p.borderHairline}`,
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <AvatarCircle id={`${artboardId}-av-${person.id}`} name={person.name} initials={person.init} bgColor={person.bg} size={42} palette={p} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <SpecText id={`${artboardId}-n-${person.id}`} name="Discover Name" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                        {person.name}
                      </SpecText>
                      <div
                        {...inspectAttrs({
                          id: `${artboardId}-deg-${person.id}`,
                          name: `${person.degree} Degree Tag`,
                          role: 'badge',
                          bgToken: isSecond ? p.threadAccentBgToken : 'Degree / 3rd Violet Soft',
                          sizeHint: 'wrapContent × 20 dp',
                        })}
                        style={{
                          height: 20,
                          padding: '0 7px',
                          borderRadius: 999,
                          backgroundColor: tagBg,
                          display: 'inline-flex',
                          alignItems: 'center',
                        }}
                      >
                        <SpecText id={`${artboardId}-deg-t-${person.id}`} name="Degree Tag Label" variant="badge" color={tagText}>
                          {person.degree}
                        </SpecText>
                      </div>
                    </div>
                    <SpecText
                      id={`${artboardId}-h-${person.id}`}
                      name="Handle & Role"
                      variant="badge"
                      color={p.textSecondary}
                      colorToken={p.textSecondaryToken}
                      style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                    >
                      {person.handle}
                    </SpecText>
                  </div>
                </div>

                <div
                  {...inspectAttrs({
                    id: `${artboardId}-conn-${person.id}`,
                    name: 'Connect Action Button',
                    role: 'button',
                    bgToken: p.threadAccentBgToken,
                    sizeHint: 'wrapContent × 32 dp',
                  })}
                  style={{
                    height: 32,
                    padding: '0 10px',
                    borderRadius: 10,
                    backgroundColor: p.threadAccentBg,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    flexShrink: 0,
                  }}
                >
                  <UserPlus size={14} color={p.brandPrimary} />
                  <SpecText id={`${artboardId}-conn-lbl-${person.id}`} name="Connect Label" variant="badge" color={p.brandPrimary} colorToken={p.brandPrimaryToken}>
                    Connect
                  </SpecText>
                </div>
              </div>

              {/* Mutual Connections Strip */}
              <div
                {...inspectAttrs({
                  id: `${artboardId}-mut-${person.id}`,
                  name: 'Mutual Connections Info Row',
                  role: 'row',
                  bgToken: p.surfacePrimaryToken,
                  sizeHint: 'fillMaxWidth × 28 dp',
                })}
                style={{
                  minHeight: 28,
                  padding: '4px 8px',
                  borderRadius: 10,
                  backgroundColor: p.surfacePrimary,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  {person.mutualAvatars.map((ma, idx) => (
                    <div
                      key={ma.i}
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: 999,
                        backgroundColor: ma.c,
                        border: `1.5px solid ${p.surfacePrimary}`,
                        marginLeft: idx > 0 ? -6 : 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 8.5,
                        fontWeight: 700,
                        color: '#FFFFFF',
                      }}
                    >
                      {ma.i}
                    </div>
                  ))}
                </div>
                <SpecText id={`${artboardId}-mut-txt-${person.id}`} name="Mutual Names" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                  {person.mutualText}
                </SpecText>
              </div>
            </div>
          )
        })}

        {/* Mutual Privacy Note */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, paddingTop: 2 }}>
          <Network size={13} color={p.textTertiary} />
          <SpecText id={`${artboardId}-priv-note`} name="Mutual Privacy Note" variant="badge" color={p.textTertiary} colorToken={p.textTertiaryToken}>
            Controlled by Settings → Privacy → Mutual Connections
          </SpecText>
        </div>
      </div>

      <BottomNavBar artboardId={artboardId} activeTab="contacts" palette={p} />
      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function PeopleDiscoverTabLightScreen() {
  return <PeopleDiscoverTabBase artboardId="people-discover-light" palette={LIGHT_PALETTE} />
}
export function PeopleDiscoverTabDarkScreen() {
  return <PeopleDiscoverTabBase artboardId="people-discover-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 2. Connection Requests Inbox (Light & Dark)
// ---------------------------------------------------------------------------
function ConnectionRequestsBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  const requests = [
    { id: 'r1', name: 'Sana Tariq', handle: '@sana.t', init: 'ST', bg: '#0284C7', deg: '2nd Degree', mutual: 'Maya Lin & 3 mutuals', note: 'Hi! Would love to collaborate on the mobile design kit.' },
    { id: 'r2', name: 'Devon Brooks', handle: '@devon.b', init: 'DB', bg: '#7C3AED', deg: '2nd Degree', mutual: 'Arjun Patel', note: 'Connecting via Threadly Audio Guild.' },
    { id: 'r3', name: 'Priya Nair', handle: '@priya.n', init: 'PN', bg: '#059669', deg: '3rd Degree', mutual: '1 mutual connection', note: '' },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={`People / Connection Requests (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <div style={{ height: 52, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: `1px solid ${p.borderHairline}`, flexShrink: 0 }}>
        <ArrowLeft size={20} color={p.textPrimary} />
        <SpecText id={`${artboardId}-hdr`} name="Requests Header" variant="screenTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
          Connection Requests
        </SpecText>
      </div>

      {/* Received / Sent Segmented Switch */}
      <div style={{ padding: '10px 14px', backgroundColor: p.bgCanvas, borderBottom: `1px solid ${p.borderHairline}` }}>
        <div style={{ height: 34, padding: 3, borderRadius: 10, backgroundColor: p.surfaceSecondary, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
          {['Received (3)', 'Sent (2)'].map((lbl, idx) => (
            <div
              key={lbl}
              style={{
                borderRadius: 8,
                backgroundColor: idx === 0 ? (isDark ? p.surfaceElevated : '#FFFFFF') : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <SpecText id={`${artboardId}-seg-${idx}`} name={lbl} variant="caption" color={idx === 0 ? p.brandPrimary : p.textSecondary} colorToken={idx === 0 ? p.brandPrimaryToken : p.textSecondaryToken} style={{ fontWeight: 600 }}>
                {lbl}
              </SpecText>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, backgroundColor: p.surfacePrimary, padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {requests.map((r) => (
          <div
            key={r.id}
            {...inspectAttrs({ id: `${artboardId}-card-${r.id}`, name: `${r.name} Request Card`, role: 'surface', bgToken: p.surfaceElevatedToken, borderToken: p.borderHairlineToken, sizeHint: 'fillMaxWidth × wrapContent' })}
            style={{
              borderRadius: 16,
              backgroundColor: p.surfaceElevated,
              border: `1px solid ${p.borderHairline}`,
              padding: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <AvatarCircle id={`${artboardId}-av-${r.id}`} name={r.name} initials={r.init} bgColor={r.bg} size={44} palette={p} />
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <SpecText id={`${artboardId}-n-${r.id}`} name="Sender Name" variant="titleMedium" color={p.textPrimary} colorToken={p.textPrimaryToken}>
                      {r.name}
                    </SpecText>
                    <div style={{ padding: '1px 6px', borderRadius: 999, backgroundColor: p.threadAccentBg }}>
                      <SpecText id={`${artboardId}-d-${r.id}`} name="Degree Tag" variant="badge" color={p.threadAccentText} colorToken={p.threadAccentTextToken}>
                        {r.deg}
                      </SpecText>
                    </div>
                  </div>
                  <SpecText id={`${artboardId}-m-${r.id}`} name="Mutual Info" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                    {r.handle} • {r.mutual}
                  </SpecText>
                </div>
              </div>
            </div>

            {r.note && (
              <div style={{ padding: '8px 10px', borderRadius: 10, backgroundColor: p.surfacePrimary }}>
                <SpecText id={`${artboardId}-note-${r.id}`} name="Intro Note" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                  &ldquo;{r.note}&rdquo;
                </SpecText>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <div style={{ height: 34, borderRadius: 10, border: `1px solid ${p.borderHairline}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
                <X size={14} color={p.textSecondary} />
                <SpecText id={`${artboardId}-ign-${r.id}`} name="Ignore CTA" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken} style={{ fontWeight: 600 }}>
                  Ignore
                </SpecText>
              </div>
              <div style={{ height: 34, borderRadius: 10, backgroundColor: p.brandPrimary, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
                <Check size={14} color="#FFFFFF" />
                <SpecText id={`${artboardId}-acc-${r.id}`} name="Accept CTA" variant="caption" color="#FFFFFF" style={{ fontWeight: 600 }}>
                  Accept
                </SpecText>
              </div>
            </div>
          </div>
        ))}
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function ConnectionRequestsLightScreen() {
  return <ConnectionRequestsBase artboardId="people-requests-light" palette={LIGHT_PALETTE} />
}
export function ConnectionRequestsDarkScreen() {
  return <ConnectionRequestsBase artboardId="people-requests-dark" palette={DARK_PALETTE} />
}

// ---------------------------------------------------------------------------
// 3. Blocked Users Screen (Light & Dark)
// ---------------------------------------------------------------------------
function BlockedUsersBase({ artboardId, palette: p }: { artboardId: string; palette: ThreadlyPalette }) {
  const isDark = p.mode === 'dark'
  const blocked = [
    { id: 'b1', name: 'Spam Promo Account', handle: '@promo.alerts99', date: 'Blocked Dec 2' },
    { id: 'b2', name: 'Unknown Bot', handle: '@relay.bot04', date: 'Blocked Nov 19' },
    { id: 'b3', name: 'Former Sandbox ID', handle: '@old.test.id', date: 'Blocked Oct 11' },
  ]

  return (
    <PhoneScreen artboardId={artboardId} title={`Privacy / Blocked Users (${isDark ? 'Dark' : 'Light'})`} palette={p}>
      <StatusBar artboardId={artboardId} palette={p} />
      <div style={{ height: 52, padding: '0 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${p.borderHairline}`, flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ArrowLeft size={20} color={p.textPrimary} />
          <SpecText id={`${artboardId}-hdr`} name="Blocked Header" variant="screenTitle" color={p.textPrimary} colorToken={p.textPrimaryToken}>
            Blocked Contacts
          </SpecText>
        </div>
        <UserPlus size={18} color={p.brandPrimary} />
      </div>

      <div style={{ flex: 1, backgroundColor: p.surfacePrimary, padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ padding: 12, borderRadius: 14, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, display: 'flex', alignItems: 'center', gap: 10 }}>
          <ShieldAlert size={18} color={p.statusWarning} />
          <SpecText id={`${artboardId}-info`} name="Blocked Behavior Note" variant="caption" color={p.textSecondary} colorToken={p.textSecondaryToken}>
            Blocked contacts cannot call you, see your online status, or send you messages.
          </SpecText>
        </div>

        <div style={{ borderRadius: 16, backgroundColor: p.surfaceElevated, border: `1px solid ${p.borderHairline}`, overflow: 'hidden' }}>
          {blocked.map((b, i) => (
            <div key={b.id} style={{ padding: 12, borderTop: i > 0 ? `1px solid ${p.borderHairline}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 38, height: 38, borderRadius: 999, backgroundColor: 'rgba(239, 68, 68, 0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Ban size={17} color={p.statusDanger} />
                </div>
                <div>
                  <SpecText id={`${artboardId}-bn-${b.id}`} name="Blocked Name" variant="bodyPreview" color={p.textPrimary} colorToken={p.textPrimaryToken} style={{ fontWeight: 600 }}>
                    {b.name}
                  </SpecText>
                  <SpecText id={`${artboardId}-bh-${b.id}`} name="Blocked Handle" variant="badge" color={p.textSecondary} colorToken={p.textSecondaryToken}>
                    {b.handle} • {b.date}
                  </SpecText>
                </div>
              </div>
              <div style={{ padding: '5px 10px', borderRadius: 8, border: `1px solid ${p.borderHairline}` }}>
                <SpecText id={`${artboardId}-unb-${b.id}`} name="Unblock CTA" variant="badge" color={p.brandPrimary} colorToken={p.brandPrimaryToken}>
                  Unblock
                </SpecText>
              </div>
            </div>
          ))}
        </div>
      </div>

      <GestureNavBar artboardId={artboardId} palette={p} />
    </PhoneScreen>
  )
}

export function BlockedUsersLightScreen() {
  return <BlockedUsersBase artboardId="people-blocked-light" palette={LIGHT_PALETTE} />
}
export function BlockedUsersDarkScreen() {
  return <BlockedUsersBase artboardId="people-blocked-dark" palette={DARK_PALETTE} />
}
