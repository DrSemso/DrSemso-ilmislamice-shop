-- Payment method: cash on delivery (cod) or bank transfer (bank).
alter table orders add column if not exists payment text not null default 'cod' check (payment in ('cod', 'bank'));
