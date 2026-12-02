#!/usr/bin/env python3
"""
This module provides a simple helper function used for pagination.
It converts pagination parameters into a range of list indexes.
"""
from typing import Tuple


def index_range(page: int, page_size: int) -> Tuple[int, int]:
    """
    Return a tuple containing the start index and the end index
    of the items to return for the given page and page size.
    Page numbers are 1-indexed, so the first page is page 1.
    """
    start = (page - 1) * page_size
    end = start + page_size

    return (start, end )
