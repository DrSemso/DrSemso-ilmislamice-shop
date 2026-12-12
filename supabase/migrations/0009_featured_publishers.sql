-- Featured publishers shown at the top of /izdavaci.
alter table publishers add column if not exists is_featured boolean not null default false;
