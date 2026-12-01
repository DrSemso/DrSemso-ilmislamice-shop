-- Personal pickup (Novi Pazar, Tutin): no shipping charged.
alter table orders add column if not exists pickup boolean not null default false;
