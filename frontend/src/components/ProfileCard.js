function ProfileCard({ profile }) {
    return (
        <div style={{
            display: 'inline-block',
            textAlign: 'center',
            margin: '0.5rem',
            cursor: 'pointer'
        }}>
            <img 
                src={profile.image}
                alt={profile.name}
                style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover' }}
            />
            <p style={{ color: 'white', marginTop: '0.5rem' }}>{profile.name}</p>
        </div>
    )
}

export default ProfileCard;