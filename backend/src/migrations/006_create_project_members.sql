CREATE TABLE project_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    added_by UUID REFERENCES users(id) ON DELETE SET NULL,
    project_role VARCHAR(30) NOT NULL DEFAULT 'member'
        CHECK (project_role IN ('project_lead', 'member', 'viewer')),
    joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE (project_id, user_id)
);

CREATE INDEX idx_project_members_project_id
ON project_members(project_id);

CREATE INDEX idx_project_members_user_id
ON project_members(user_id);