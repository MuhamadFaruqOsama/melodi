import type { Icon } from '@tabler/icons-react'
import { Link, useMatches } from '@tanstack/react-router'
import { Breadcrumb as BaseBreadcrumb, BreadcrumbItem as BaseBreadcrumbItem, BreadcrumbLink as BaseBreadcrumbLink, BreadcrumbPage as BaseBreadcrumbPage, BreadcrumbEllipsis, BreadcrumbList, BreadcrumbSeparator } from '@wiyora/ui/components/base/breadcrumb'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@wiyora/ui/components/base/dropdown-menu'
import { useMediaQuery } from '@wiyora/ui/hooks/use-media-query'
import React, { useMemo } from 'react'

interface BreadcrumbProps {
  title: string
  icon?: Icon
}

function BreadcrumbPage(props: BreadcrumbProps) {
  return (
    <BaseBreadcrumbPage className="flex items-center gap-1">
      {props.icon && <props.icon className="size-4" />}
      {props.title && (<span>{props.title}</span>)}
    </BaseBreadcrumbPage>
  )
}

interface BreadcrumbLinkProps extends BreadcrumbProps {
  pathname: string
}

function BreadcrumbLink(props: BreadcrumbLinkProps) {
  return (
    <BaseBreadcrumbLink asChild>
      <Link to={props.pathname} className="flex items-center gap-1">
        {props.icon && <props.icon className="size-4" />}
        {props.title && (<span>{props.title}</span>)}
      </Link>
    </BaseBreadcrumbLink>
  )
}

interface BreadcrumbDropdownProps {
  data: BreadcrumbData[]
}

function BreadcrumbDropdown({ data }: BreadcrumbDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-1">
        <BreadcrumbEllipsis className="size-4" />
        <span className="sr-only">Toggle menu</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        {data.map(item => (
          <DropdownMenuItem key={item.id} asChild>
            <Link to={item.pathname} className="flex items-center gap-1">
              {item.icon && <item.icon className="size-4" />}
              {item.title && (<span>{item.title}</span>)}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

interface BreadcrumbData {
  id: string
  title: string
  icon?: Icon
  pathname: string
}

function isSameLastPath(list: BreadcrumbData[]) {
  if (list.length < 2) {
    return false
  }

  const [parent, last] = list.slice(-2)
  return last.pathname === `${parent.pathname}/`
}

export function Breadcrumb() {
  const isMobile = useMediaQuery('(max-width: 1023px)')
  const matches = useMatches()

  const data = useMemo(() => {
    if (matches.length <= 1) {
      return []
    }

    const list: BreadcrumbData[] = matches.map(({ id, pathname, staticData }, idx) => {
      const { title, icon } = staticData
      return {
        id,
        title: idx === 0 ? '' : title,
        icon,
        pathname,
      }
    })

    if (isSameLastPath(list)) {
      list.splice(list.length - 1, 1)
    }

    if (list.length > 3 && isMobile) {
      const last = list.length - 1
      return [
        ...list.slice(0, 1),
        list.slice(1, last),
        list[last],
      ]
    }

    return list
  }, [matches, isMobile])

  return (
    <BaseBreadcrumb>
      <BreadcrumbList>
        {data.map((item, idx) => {
          const isLast = data.length - 1 === idx
          const isArray = Array.isArray(item)

          const content = (() => {
            if (isArray) {
              return <BreadcrumbDropdown data={item} />
            }

            const { title, icon, pathname } = item
            if (isLast) {
              return <BreadcrumbPage title={title} icon={icon} />
            }

            return <BreadcrumbLink pathname={pathname} title={title} icon={icon} />
          })()

          return (
            <React.Fragment key={isArray ? `group-${idx}` : item.id}>
              <BaseBreadcrumbItem>
                {content}
              </BaseBreadcrumbItem>
              {!isLast && (
                <BreadcrumbSeparator />
              )}
            </React.Fragment>
          )
        })}
      </BreadcrumbList>
    </BaseBreadcrumb>
  )
}
