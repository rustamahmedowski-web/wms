"""inventory tables

Revision ID: 8dd6b1d5c772
Revises: 2c658649ace3
Create Date: 2025-06-22 19:36:11.975362

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '8dd6b1d5c772'
down_revision: Union[str, None] = '2c658649ace3'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade():
    op.create_table(
        'inventory_sessions',
        sa.Column('id', sa.Integer(), primary_key=True),
        sa.Column('warehouse_id', sa.Integer(), nullable=False),
        sa.Column('date', sa.Date(), nullable=False),
        sa.Column('status', sa.String(), nullable=False, default='open'),
    )
    op.create_table(
        'inventory_items',
        sa.Column('id', sa.Integer(), primary_key=True),
        sa.Column('session_id', sa.Integer(), nullable=False),
        sa.Column('material_id', sa.Integer(), nullable=True),
        sa.Column('product_id', sa.Integer(), nullable=True),
        sa.Column('expected_qty', sa.Float(), nullable=False),
        sa.Column('actual_qty', sa.Float(), nullable=False),
        sa.Column('unit', sa.String(), nullable=False),
    )

def downgrade():
    op.drop_table('inventory_items')
    op.drop_table('inventory_sessions')
