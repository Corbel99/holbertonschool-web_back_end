# Pagination

Holberton School project (`holbertonschool-web_back_end`) about paginating a large dataset
(`Popular_Baby_Names.csv`) the way a REST API would.

## Learning objectives

- Paginate a dataset with simple `page` and `page_size` parameters
- Paginate a dataset with hypermedia metadata (HATEOAS)
- Paginate in a deletion-resilient manner

## Requirements

- Ubuntu 20.04 LTS, `python3` (version 3.9)
- Every file starts with `#!/usr/bin/env python3` and ends with a new line
- Code follows `pycodestyle` (version 2.5.*)
- Every module, class and function has a docstring
- Every function and coroutine is type-annotated

## Setup

Download `Popular_Baby_Names.csv` from the project page and place it in this folder.

## Files

| File | Description |
|---|---|
| `0-simple_helper_function.py` | `index_range(page, page_size)`: returns the `(start, end)` indexes of a page |
| `1-simple_pagination.py` | `Server.get_page(page, page_size)`: returns the rows of the requested page |
| `2-hypermedia_pagination.py` | `Server.get_hyper(page, page_size)`: returns the page with hypermedia metadata |
| `3-hypermedia_del_pagination.py` | `Server.get_hyper_index(index, page_size)`: deletion-resilient pagination |

## Author

Thomas ([Corbel99](https://github.com/Corbel99))
