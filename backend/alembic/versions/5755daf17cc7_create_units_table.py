"""create units table

Revision ID: 5755daf17cc7
Revises: 703108af19c8
Create Date: 2025-06-22 10:24:13.492603

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '5755daf17cc7'
down_revision: Union[str, None] = '703108af19c8'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        'units',
        sa.Column('id', sa.Integer(), primary_key=True),
        sa.Column('code', sa.String(), nullable=False),
        sa.Column('name', sa.String(), nullable=False)
    )


def downgrade() -> None:
    op.drop_table('units')