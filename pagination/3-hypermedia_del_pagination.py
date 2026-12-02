#!/usr/bin/env python3
"""
Deletion-resilient hypermedia pagination.
This module paginates a dataset of popular baby names so that
rows deleted between two requests do not make the user miss items.
"""
import csv
import math
from typing import Any, Dict, List


class Server:
    """Server class to paginate a database of popular baby names.
    """
    DATA_FILE = "Popular_Baby_Names.csv"

    def __init__(self) -> None:
        """Initialize the server with empty dataset caches."""
        self.__dataset = None
        self.__indexed_dataset = None

    def dataset(self) -> List[List]:
        """Load the dataset from the CSV file once and return it cached.
        """
        if self.__dataset is None:
            with open(self.DATA_FILE) as f:
                reader = csv.reader(f)
                dataset = [row for row in reader]
            self.__dataset = dataset[1:]

        return self.__dataset

    def indexed_dataset(self) -> Dict[int, List]:
        """Return the dataset indexed by sorting position, starting at 0.
        """
        if self.__indexed_dataset is None:
            dataset = self.dataset()
            truncated_dataset = dataset[:1000]
            self.__indexed_dataset = {
                i: dataset[i] for i in range(len(dataset))
            }
        return self.__indexed_dataset

    def get_hyper_index(self, index: int = None,
                        page_size: int = 10) -> Dict[str, Any]:
        """
        Return a dictionary describing a page starting at the given index:
        the current index, the next index to query, the page size
        and the data, while staying correct after deletions.
        """
        if index is None:
            index = 0

        assert 0 <= index < len(self.indexed_dataset())

        dataset = self.indexed_dataset()   # le dictionnaire
        data = []                          # la page, vide au départ
        current = index                    # le doigt qui avance clé par clé

        last_key = max(dataset)
        while len(data) < page_size and current <= last_key:
            if current in dataset:
                data.append(dataset[current])
            current += 1
        return {
            "index": index,
            "data": data,
            "page_size": page_size,
            "next_index": current,
        }
