CREATE TABLE team_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    team_id UUID NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    added_by UUID REFERENCES users(id) ON DELETE SET NULL,
    role VARCHAR(30) NOT NULL DEFAULT 'member'
        CHECK (role IN ('team_lead', 'member')),
    joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE (team_id, user_id)
);

CREATE INDEX idx_team_members_team_id
ON team_members(team_id);

CREATE INDEX idx_team_members_user_id
ON team_members(user_id);