-- Let a signed-in invitee see the group's name before accepting an invite.
-- The invitation itself remains visible only to its recipient and group members.
create policy "Invitees can view groups they are invited to"
  on public.groups for select to authenticated
  using (
    exists (
      select 1
      from public.group_invites gi
      where gi.group_id = groups.id
        and gi.invited_user_id = (select auth.uid())
        and gi.status = 'pending'
    )
  );
